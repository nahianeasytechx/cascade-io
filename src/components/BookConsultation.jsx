import React from 'react'
import Faq from './Faq'
import Form from './Form'

const BookConsultation = () => {
  return (
<>
<div className="bg-background">
    <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2">
        <div className=''>
            <Faq/>
        </div>
        <div><Form/></div>
    </div>
</div>
</>
  )
}

export default BookConsultation