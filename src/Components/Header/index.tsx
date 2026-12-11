import siteConfig from '../../siteConfig.json'

const Header = () => (
	<div>
		<img
			src='/bannerbig.webp'
			height={149}
			width={1140}
			fetchPriority='high'
			alt={`${siteConfig.totalGames} Game Bản Quyền Miễn Phí Cho Khách Hàng REDshop.vn.`}
		/>
	</div>
)

export default Header
