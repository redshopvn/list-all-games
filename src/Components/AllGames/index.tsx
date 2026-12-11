import ReactPaginate from 'react-paginate'
import { useState } from 'react'
import { allGames } from '../../data/games'
import GameImage from '../GameImage'

const ITEMS_PER_PAGE = 45
const PAGE_COUNT = Math.ceil(allGames.length / ITEMS_PER_PAGE)

const AllGames = () => {
    const [itemOffset, setItemOffset] = useState(0)
    const currentItems = allGames.slice(itemOffset, itemOffset + ITEMS_PER_PAGE)

    const handlePageClick = ({ selected }: { selected: number }) => {
        setItemOffset(selected * ITEMS_PER_PAGE)
        document.getElementById('first-game')?.scrollIntoView()
    }

    return (
        <div className='main_container'>
            <div id="list_game_container" className='list_game_container'>
                <div id='first-game' />
                {currentItems.map((g, i) => (
                    <div className='ig' key={`game-${g.app_id ?? g.name}-${itemOffset + i}`}>
                        <GameImage name={g.name} src={g.image} width={135} height={195} />
                        <div className="title">{g.name}</div>
                    </div>
                ))}
            </div>
            <ReactPaginate
                nextLabel="Tiếp >"
                onPageChange={handlePageClick}
                pageRangeDisplayed={3}
                marginPagesDisplayed={2}
                pageCount={PAGE_COUNT}
                previousLabel="< Trước"
                pageClassName="page-item"
                pageLinkClassName="page-link"
                previousClassName="page-item"
                previousLinkClassName="page-link"
                nextClassName="page-item"
                nextLinkClassName="page-link"
                breakLabel="..."
                breakClassName="page-item"
                breakLinkClassName="page-link"
                containerClassName="pagination"
                activeClassName="active"
                renderOnZeroPageCount={null}
            />
        </div>
    )
}

export default AllGames
