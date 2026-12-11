import { highlightGames, newGames } from '../../data/games'
import GameImage from '../GameImage'

const NewGames = () => (
    <div className="card_new">
        <p className='message'>🌟🌟🌟GAME MỚI🌟🌟🌟</p>
        <div id="list_game_container" className='list_game_container_new'>
            <div className='highlight'>
                {highlightGames.map((g, i) => (
                    <div className='highlight_game' key={`highlight-${g.app_id ?? g.name}-${i}`}>
                        <GameImage name={g.name} src={g.image} />
                    </div>
                ))}
            </div>
            {newGames.map((g, i) => (
                <div className='ig' key={`new-${g.app_id ?? g.name}-${i}`}>
                    <GameImage name={g.name} src={g.image} width={135} height={195} />
                </div>
            ))}
        </div>
    </div>
)

export default NewGames
