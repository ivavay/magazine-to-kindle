window.addEventListener("message", (event) => {
  if (event.source !== window || event.data?.source !== "offprint-web") return;
  if (event.data.type !== "get-saved-items") return;

  chrome.runtime.sendMessage({ type: "get-saved-items" }).then((response) => {
    window.postMessage({
      source: "offprint-extension",
      requestId: event.data.requestId,
      items: response?.items || [],
    }, window.location.origin);
  });
});
