// Faster start than Unity's own loader, which downloads the whole game, then unpacks it in JavaScript, then compiles it.
// Here the browser unpacks and compiles while the files are still downloading, with its own built-in (much faster) unpacker.
// If the browser can't do this, or anything goes wrong before the game starts, the page uses Unity's normal loading instead.
(function () {
  "use strict";
  var supported = typeof DecompressionStream === "function" && typeof ReadableStream === "function" &&
    typeof WebAssembly === "object" && typeof WebAssembly.compileStreaming === "function" && location.protocol !== "file:";

  // Share of the download each file is, for the progress bar.
  var WEIGHT = { code: 0.68, data: 0.31, framework: 0.01 };

  // The unpacked contents of a build file. Some hosts already unpack it for us (Content-Encoding), so look at the first bytes.
  function open(url, cache, onPart) {
    return fetch(url, { cache: cache, credentials: "same-origin" }).then(function (response) {
      if (!response.ok || !response.body) throw new Error("couldn't download " + url);
      var total = parseInt(response.headers.get("Content-Length"), 10) || 0, loaded = 0;
      var reader = response.body.getReader();
      function count(chunk) { loaded += chunk.length; if (total) onPart(Math.min(1, loaded / total)); }
      return reader.read().then(function (first) {
        if (first.done) throw new Error("empty file " + url);
        count(first.value);
        var body = new ReadableStream({
          start: function (c) { c.enqueue(first.value); },
          pull: function (c) {
            return reader.read().then(function (r) {
              if (r.done) { onPart(1); c.close(); } else { count(r.value); c.enqueue(r.value); }
            });
          },
          cancel: function (why) { return reader.cancel(why); }
        });
        return first.value[0] === 0x1f ? body.pipeThrough(new DecompressionStream("gzip")) : body;
      });
    });
  }

  // File names are hashes of the contents, so a copy the browser kept is always the right one ("force-cache"). If it turns out
  // damaged, or the connection drops, try once more from the network.
  function load(url, onPart, read) {
    return open(url, "force-cache", onPart).then(read).catch(function () {
      return open(url, "reload", onPart).then(function (stream) { return read(stream, true); });
    });
  }

  function readCode(stream, retry) {
    var response = new Response(stream, { headers: { "Content-Type": "application/wasm" } });
    return retry ? response.arrayBuffer().then(function (bytes) { return WebAssembly.compile(bytes); }) : WebAssembly.compileStreaming(response);
  }

  function blobUrl(content, type) { return URL.createObjectURL(new Blob([content], { type: type })); }

  function readAsUrl(type) {
    return function (stream) { return new Response(stream).blob().then(function (b) { return blobUrl(b, type); }); };
  }

  window.HueSlideFast = {
    /**
     * Starts downloading the game. Resolves to null when the normal loading should be used, else to:
     *   config   what to pass to createUnityInstance;
     *   failed   rejects if the game's code can't be started (Unity itself would wait forever);
     *   release  frees the unpacked copies; call it once the game runs.
     */
    start: function (config, onProgress) {
      if (!supported) return Promise.resolve(null);
      var parts = { code: 0, data: 0, framework: 0 };
      function track(name) {
        return function (part) {
          parts[name] = Math.max(parts[name], part);
          onProgress(parts.code * WEIGHT.code + parts.data * WEIGHT.data + parts.framework * WEIGHT.framework);
        };
      }
      var fail, failed = new Promise(function (_, reject) { fail = reject; });
      failed.catch(function () { }); // also handled by the page; this only silences "unhandled rejection"
      var code = load(config.codeUrl, track("code"), readCode);
      code.catch(fail);
      return Promise.all([
        load(config.dataUrl, track("data"), readAsUrl("application/octet-stream")),
        load(config.frameworkUrl, track("framework"), readAsUrl("text/javascript"))
      ]).then(function (urls) {
        // Unity insists on fetching a code file; give it an empty one, since the real one is already on its way.
        var empty = blobUrl(new Uint8Array(8), "application/wasm");
        return {
          config: Object.assign({}, config, {
            dataUrl: urls[0],
            frameworkUrl: urls[1],
            codeUrl: empty,
            instantiateWasm: function (imports, done) {
              code.then(function (module) {
                return WebAssembly.instantiate(module, imports).then(function (instance) { done(instance, module); });
              }).catch(fail);
              return {};
            }
          }),
          failed: failed,
          release: function () { urls.concat(empty).forEach(function (u) { URL.revokeObjectURL(u); }); }
        };
      }).catch(function (error) {
        console.warn("Fast loading failed, using the normal loader: " + error);
        return null;
      });
    }
  };
})();
