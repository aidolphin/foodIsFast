export type Food={
  id:number;
  name:string;
  category:string;
  price:number;
  note?:string;
  image?:string;
  description?:string;
  ingredients?:string;
};

export const defaultFoods: Food[] = [["Steam Momo","Mo:Mo",140],["Jhol Momo","Mo:Mo",170],["Fry Momo","Mo:Mo",170],["Crunchy Momo (8 pcs)","Mo:Mo",200],["Chilly Momo","Mo:Mo",220],["Momo Chowmein Mix","Noodles",150],["Veg Thukpa","Thukpa",120],["Chicken Thukpa (with Sausage)","Thukpa",170],["Momo Mix Thukpa","Thukpa",200],["Chicken Burger","Burger",150],["Veg Cheese Burger (French Fries)","Burger",190],["Chicken Cheese Burger (French Fries)","Burger",250],["Veg Roll","Roll",120],["Chicken Roll","Roll",150],["Egg Roll","Roll",150],["Special Roll (Egg, Chicken)","Roll",200],["Potato Spring","Snacks",70],["Chatpat","Street food",100],["French Fry","Snacks",130],["Peanut Sadheko","Snacks",150],["Sausage (1 pc)","Meet & Chicken Snacks",60],["Sausage (2 pcs)","Meet & Chicken Snacks",100],["Corn Dog","Snacks",150],["Cheese Corn Dog","Snacks",180],["Chicken Wings (1 pc)","Meet & Chicken Snacks",130],["Leg Piece (1 pc)","Meet & Chicken Snacks",130],["Chicken Chilly","Meet & Chicken Snacks",380],["Chicken Chatpat","Street food",170],["Dew","Cold Drinks & Lassi",75],["Slice","Cold Drinks & Lassi",75],["Pepsi","Cold Drinks & Lassi",75],["Plain Lassi","Cold Drinks & Lassi",110],["Banana Lassi","Cold Drinks & Lassi",140],["Black Tea","Hot Beverages",30],["Milk Tea","Hot Beverages",35],["Lemon Tea","Hot Beverages",40],["Black Coffee","Hot Beverages",60],["Milk Coffee","Hot Beverages",80],["Hot Lemon with Honey","Hot Beverages",140]].map((x,i)=>({
  id:i+1,
  name:String(x[0]),
  category:String(x[1]),
  price:Number(x[2]),
  note:x[3]?String(x[3]):undefined,
}));

export const fixedCategories=["All","Meet & Chicken Snacks"] as const;
