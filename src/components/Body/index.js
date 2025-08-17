import './index.css'

const Body = props => {
  const {showContent, showLeftNavbar, showRightNavbar} = props

  return (
    <div className="body-container">
      {showLeftNavbar && (
        <div className="left-navbar">
          <h1 className="left-navbar-heading">Left Navbar Menu</h1>
          <ul className="left-navbar-list">
            <li className="left-navbar-item">Item 1</li>
            <li className="left-navbar-item">Item 2</li>
            <li className="left-navbar-item">Item 3</li>
            <li className="left-navbar-item">Item 4</li>
          </ul>
        </div>
      )}
      {showContent && (
        <div className="content">
          <h1 className="content-heading">Content</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam.
          </p>
        </div>
      )}
      {showRightNavbar && (
        <div className="right-navbar">
          <h1 className="right-navbar-heading">Right Navbar</h1>
          <div className="right-navbar-list">
            <div className="ad-box">Ad 1</div>
            <div className="ad-box">Ad 2</div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Body
