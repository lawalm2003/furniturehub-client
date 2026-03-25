import React, { useState } from 'react'

function Search({searchProducts}) {
  const [text, setText] = useState('')

  const onChange= (e) =>{
      setText(e.target.value)
  }

  const onsubmit = (e) => {
    e.preventDefault()
    searchProducts(text);
    setText('')
  }

  return (
    <div>
        <div className='product_overview mt-5'>
            <h2 className='pb-3'>Product Overview</h2>
        </div>
        <form onSubmit={onsubmit} className='d-flex'>
            <div className="search_txt d-flex align-content-center">
                <i className="fa-solid fa-magnifying-glass"></i>
                <input type="text" name='text' placeholder='Search' value={text} onChange={onChange}/>        
            </div>
            <input type="submit" value='Submit' className='search_btn'/>
        </form>
    </div>
  )
}

export default Search
