import React from 'react'

// {
// fruits.map((fruit)=>(
// ))}
// const fruits=['apple','um','jam','banama']
// fruits.map((fruit,index) => (



//     <li key={index}>
//         {index +1}-{fruit}</li>


// ))

//         }
const fruits=['apple','apple','um','jam','banama']

const Keies = () => {
  return (
    <div>
        
        {
fruits.map((fruit,index) => (



    <li key={index}>
        {index +1}-{fruit}</li>


))

        }
        <hr className=' border-2  bg-blue-500' />
    </div>
  )
}

export default Keies