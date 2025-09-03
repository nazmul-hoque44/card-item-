import React, { useState } from 'react'
const Products=[
{id:1,name:'apple',sad:'misty',price:'20'} ,   
{id:2,name:'kmola',sad:'misty',price:'20'},
{id:3,name:'kla',sad:'misty',price:'20'},
{id:4,name:'jam',sad:'misty',price:'20'},
{id:5,name:'katol',sad:'misty',price:'20'},
{id:6,name:'malta',sad:'misty',price:'20'},
{id:7,name:'tormuj',sad:'misty',price:'20'},
];

const Product = () => {
const [carditem,setcarditem] = useState([]);
console.log(carditem)
  const handleClick= (item)=>{
// console.log(item);
setcarditem((ageritem)=>([...ageritem, item]))

  }
  return (
    <div>

<h1 className='py-10  text-4xl font-bold text-center text-amber-700'> Product List</h1>
<hr className='h-2  bg-blue-400' />
<div className="container  mt-10 flex flex-col-reverse md:flex-row mx-auto gap-10">
   {/* part-1  */}
<div className='md:w-3/4  gap-4 grid grid-cols-1 md:grid-cols-3'>
{Products.map((Product)=>(
<div key={Product.id} className='  bg-amber-200 space-y-5 rounded-b-lg shadow-lg p-4'>


    <h3 className='font-bold text-5xl'>name:{Product.name}</h3>
    <p>sad:{Product.sad}</p>
    <p>price:$={20}</p>
    <button onClick={()=>handleClick(Product)} className= 'bg-green-600 w-full text-white px-4 py-2 rounded-2xl'>buy now</button>
    
</div>


))

}

</div>
{/* part-2 */}
<div className=' md:w-1/4 bg-blue-300 shadow-lg p-4 rounded-md' >
    <h1 className='py-10 text-4xl font-bold text-center text-amber-700'>card</h1>


<hr />

 {/* card e jdi taka tahle dekabe-ar na takle e rkm dhakabe */}
{carditem.length===0?(<p> no product added yet</p>):(<div>{
  
  carditem.map((li,index)=>(
<ul key={index}>
  <li>{li.name}-{li.price}</li>
  </ul>

  ))
  
  }
</div>)}

</div>


</div>












    </div>
  )
}

export default Product