import steamGames from '../steam_games.json'
import epicGames from '../epic_games.json'
import siteConfig from '../siteConfig.json'

export interface Game {
    name: string | null
    image: string
    tags?: string
    app_id?: string | null
}

// Gộp một lần khi load module, các component dùng chung thay vì tự gộp lại mỗi lần render
export const allGames: Game[] = [...(steamGames as Game[]), ...(epicGames as Game[])]

const hasTag = (g: Game, tag: string) => (g.tags ?? '').split(/\s+/).includes(tag)

export const highlightGames = allGames.filter((g) => hasTag(g, 'highlight'))
export const newGames = allGames.filter((g) => hasTag(g, siteConfig.newGamesTag) && !hasTag(g, 'highlight'))

export const searchGames = (query: string): Game[] => {
    const q = query.trim().toUpperCase()
    return allGames.filter((g) => g.name && g.name.toUpperCase().includes(q))
}
