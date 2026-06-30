import imagen1 from "../assets/01.jpg"
import imagen2 from "../assets/02.jpg"
import imagen3 from "../assets/03.jpg"

import Card from "./Card"
function Main() {
    const datos = [
        {
            id:1,
            titulo:"Para los que les gusta el rock" ,
            descripcion:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam cupiditate sed fugiat obcaecati nesciunt iste. Dolor impedit praesentium natus ratione! Cupiditate tempora minima qui magni ducimus vel modi. Illum, quaerat",
            imagen:imagen1,
            clase1:"col-sm-12 col-md-6 p-4",
            

        },
        {
            id:2,
            titulo:"Nosotros te saludamos!" ,
            descripcion:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam cupiditate sed fugiat obcaecati nesciunt iste. Dolor impedit praesentium natus ratione! Cupiditate tempora minima qui magni ducimus vel modi. Illum, quaerat",
            imagen:imagen2,
            clase1:"d-flex flex-column align-items-center w-50 order-lg-2 mt-2",
            
   
        },
        {
            id:3,
            titulo:"Lo mejor del Rock!" ,
            descripcion:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam cupiditate sed fugiat obcaecati nesciunt iste. Dolor impedit praesentium natus ratione! Cupiditate tempora minima qui magni ducimus vel modi. Illum, quaerat",
            imagen:imagen3,
            clase1:"d-flex flex-column align-items-center w-50 mt-2",
            


        }
    ]
  return (
    <main className="container">
        {datos.map((dato)=> <Card key={dato.id} titulo={dato.titulo} descripcion={dato.descripcion} imagen={dato.imagen} clase1={dato.clase1}/>)}
    </main>
  )
}

export default Main

