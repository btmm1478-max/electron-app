const information = document.getElementById('info');
information.innerText = `Node.js version: ${window.versions.node()}\nChrome version: ${window.versions.chrome()}\nElectron version: ${window.versions.electron()}`;
const func = async () => {
    const response = await window.versions.ping();
    console.log(response); //在控制台打印 'pong'
}
func();