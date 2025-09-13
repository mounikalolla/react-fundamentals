import Productcard from "./Productcard.jsx"
import UserAvatar from "./UserAvatar.jsx"
import BlogPost from "./BlogPost.jsx"
import "./App.css"

function App() {


/*  const products = [{
    productName: "product 1",
    price: 3000,
    isAvailable: true
  },
  {
    productName: "product 2",
    price: 5000,
    isAvailable: false
  },
  {
    productName: "product 3",
    price: 8000,
    isAvailable: true
  }

  ]*/
  const authors = [{
    id :1,
    author: "cotton",
    title: "new life",
    des: "new journey of life"
  },
  {
    id:2,
    author: "mouni",
    title: "chapter 2",
    des: "new journey of life 1"
  },
  {  
    id:3,
    author: "pravallika",
    title: "chapter 1",
    des: "new journey"
  },
  ]


  return (
    /* <div className="contain">
         
           < UserAvatar name={"Mounika"} course={"CSE"} RollNo={"24VV1A0539"} BloodGroup={"o+ve"} DOB={"October"}/>
           < UserAvatar name={"Pravallika"} course={"CSE"} RollNo={"24VV1A0535"} BloodGroup={"A+ve"} DOB={"August"}/>
     </div>

    <>
     /* {
        products.map((product) => (
          <Productcard
            productName={product.productName}
            price={product.price}
            isAvailable={product.isAvailable}
          />


        ))
      }*/
    <div>
      {
authors.map((authors)=>(
  <BlogPost
  key={postMessage.id}
  author={authors.author}
title={authors.title}
des={authors.des}
/>))
      
}
    </div>
)
}

export default App
