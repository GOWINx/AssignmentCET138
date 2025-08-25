(function(){
  function initTryIt(container){
    const textarea = container.querySelector('textarea[data-tryit]');
    const frame = container.querySelector('iframe[data-tryit-output]');
    const btnRun = container.querySelector('[data-tryit-run]');
    const btnReset = container.querySelector('[data-tryit-reset]');
    if(!textarea || !frame || !btnRun) return;
    const original = textarea.value;
    const run = () => { frame.srcdoc = textarea.value; };
    const reset = () => { textarea.value = original; run(); };
    btnRun.addEventListener('click', run);
    if(btnReset) btnReset.addEventListener('click', reset);
    run();
  }
  document.querySelectorAll('.card').forEach(initTryIt);
})();