// Offline app save bridge. Purchases are deliberately absent from saved JSON.
if(window.DrawerGnomesNative||window.webkit?.messageHandlers?.workshop)document.documentElement.classList.add('native-shell');
if(window.DrawerGnomesNative){exportSave=function(){save();window.DrawerGnomesNative.exportSave(JSON.stringify(state));};}
if(window.webkit?.messageHandlers?.workshop){exportSave=function(){save();window.webkit.messageHandlers.workshop.postMessage({action:'exportSave',json:JSON.stringify(state)});};document.addEventListener('click',e=>{if(e.target.matches('input[type=file]')){e.preventDefault();window.webkit.messageHandlers.workshop.postMessage({action:'importSave'});}},true);}
