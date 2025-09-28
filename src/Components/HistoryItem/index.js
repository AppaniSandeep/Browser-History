import './index.css'

const HistoryItem = props => {
  const {historyDetails, deleteItem} = props
  const {id, timeAccessed, logoUrl, title, domainUrl} = historyDetails
  const onDelete = () => {
    deleteItem(id)
  }
  return (
    <li className="list-item">
      <p className="time-accessed">{timeAccessed}</p>
      <div className="middle-content-delete-icon-container">
        <div className="middle-content">
          <div className="logo-title-container">
            <img className="logo" src={logoUrl} alt="domain logo" />
            <div className="title-url-card">
              <p className="title">{title}</p>
              <p className="url">{domainUrl}</p>
            </div>
          </div>
        </div>
        <button
          className="button"
          type="button"
          onClick={onDelete}
          data-testid="delete"
        >
          <img
            className="delete-icon"
            src="https://assets.ccbp.in/frontend/react-js/delete-img.png"
            alt="delete"
          />
        </button>
      </div>
    </li>
  )
}

export default HistoryItem
