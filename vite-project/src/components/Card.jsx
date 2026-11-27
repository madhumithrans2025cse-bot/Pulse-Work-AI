function Card(props){
    console.log(props);
    return(
        <>
        <div className="box">
            <img src={props["img"]} alt="" />
            <h2>{props["name"]}</h2>
            <p>Price : {props["price"]}</p>

        </div>
        
        </>
    )
}


export default Card;