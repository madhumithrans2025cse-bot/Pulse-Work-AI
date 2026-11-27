import Card from "./Card";

function Mobile(){
    return(
        <>
        <h1>Mobile</h1>
        <div className="mobile">
        
        <Card name = "Techno" img = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHfJAB4PwqpPZxXoTmhp1Gea2l3O3_Vl4cpHu2hlALsQ&s=10" price = "17,500" />
        <Card name = "Sumsung" img = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcsgJf-nq8lCgzU3VpQplgUMBpyozUqQ5ZsWqzJKz0tA&s=10" price = "17,500" />
        <Card name = "iPhone" img = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQu6l1MvtTXsOHN5XwBD4OTtIPH6bbm36iKbUzU7f5RbA&s=10" price = "17,500" />

        </div>
        </>
    )
}

export default Mobile;