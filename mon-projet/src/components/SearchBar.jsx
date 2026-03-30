import '../styles/SearchBar.css'
import { useState } from 'react'

function SearchBar({ onSearchChange, placeholder }) {
    const [querry, setquerry] = useState('')
    const HandleChange = (e) => {
        let val = e.target.value
        setquerry(val)
        onSearchChange(val)
    }

    return (
        <div className='search-bar'>
            <input value={querry} onChange={HandleChange} type="text" placeholder={placeholder || 'rechercher votre film ici'} />
            <button type='submit'> chercher</button>
            {console.log()}
        </div>
    )
}

export default SearchBar