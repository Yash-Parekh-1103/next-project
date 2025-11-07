import React from 'react'


// **PARAMS** AND DYNAMIC USER CONCEPT

const Userdetails  =  async ( { params }: { params : Promise< { id: string}>}) => {

  // anything write in params will be in id or use hook useParams for it.
  const { id } = await params ;
  return (
    <div>
     <h1>Showing details for user #{id}</h1>
    </div>
  )
}

export default Userdetails
