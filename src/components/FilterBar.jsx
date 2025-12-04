import React, { useState, useEffect, useMemo } from 'react'
import { debounce } from '../utils/debounce'


    function FilterBar({ onSearch }) {
      const [q, setQ] = useState('')


      const debounced = useMemo(() => debounce((value) => onSearch(value), 500), [onSearch])


      useEffect(() => {
            debounced(q)
      }, [q, debounced])


      return (
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <input className="input" placeholder="Search products by name..." value={q} onChange={e => setQ(e.target.value)} />
            </div>
      )
}

export default FilterBar;