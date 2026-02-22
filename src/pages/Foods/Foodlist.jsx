import allFoodMenus from "../../Datas/food_menu";
import "./Foodlist.css";

let Foodlist = () => {
  return (
    <div >
      <h1>Food Menus</h1>
      <div className="Menus">
        {allFoodMenus.map((element, index) => {
          return (
            <div key={`${element.id}-${element.name}`} className="menu-card">
              <h1>{element.name}</h1>
              <p className="quantity">Quantity : {element.quantity}</p>
              <p className="price">Price : {element.price}</p>
              <p className="totalprice">
                Total Price :{element.quantity * element.price}
              </p>
              <p className="unit">UNIT : {element.unit.toUpperCase()}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default Foodlist;
