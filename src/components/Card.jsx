

function Card({ titulo, descripcion, imagen, clase1, clase2 }) {
    return (
       <div className="container">
            <div className="d-flex gap-5 ">
                <div className={clase1}>
                    <h2 className=" text-center">{titulo}</h2>
                    <p className=" text-center">{descripcion}</p>
                </div>
                <div className={clase2}>
                <img src={imagen} alt="" className=" rounded-circle w-25 m-auto" />
                </div>
            </div>
        </div>
            )
}

            export default Card