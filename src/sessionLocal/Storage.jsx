export default function Storage(){
    localStorage.setItem("local",'my local');
    const localName = localStorage.getItem("local");
}
sessionStorag.setItem("session","my session");
const sessionName = sessionStorage.getItem("session")

return (
    <>
    <p>Local Storage :{LocalSession}</p>
    <p>Session Storage :{sessionName}</p>
    </>
)