// Write your code here
import ConfigurationContext from '../../context/ConfigurationContext'
import Header from '../Header'
import Body from '../Body'
import Footer from '../Footer'

import './index.css'

const Layout = () => (
  <div className="layout-container">
    <Header />
    <ConfigurationContext.Consumer>
      {value => {
        const {showContent, showLeftNavbar, showRightNavbar} = value
        return (
          <Body
            showContent={showContent}
            showLeftNavbar={showLeftNavbar}
            showRightNavbar={showRightNavbar}
          />
        )
      }}
    </ConfigurationContext.Consumer>
    <Footer />
  </div>
)

export default Layout
