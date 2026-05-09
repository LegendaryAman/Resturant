import React from 'react'
import TopList from '../components/TopList/TopList'

const Menu = () => {
  return (
    <section>
      <div className='text-7xl p-10 bg-orange-200 text-center font-serif font-bold underline decoration-orange-500 decoration-4 underline-offset-8 tracking-wide'>
  Our Menu
</div>

      <TopList showheading={false} />

    </section>
  )
}

export default Menu
