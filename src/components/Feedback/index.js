import {Component} from 'react'
import './index.css'

class Feedback extends Component {
  state = {isSubmitted: false}

  onClickEmoji = () => {
    this.setState({isSubmitted: true})
  }

  renderEmojis = () => {
    const {resources} = this.props
    const {emojis} = resources

    return (
      <div className="card-container">
        <h1 className="main-heading">
          How satisfied are you with our customer support performance?
        </h1>
        <ul className="list-container">
          {emojis.map(each => (
            <li key={each.id} className="item">
              <button
                className="emoji-btn"
                type="button"
                onClick={this.onClickEmoji}
              >
                <img src={each.imageUrl} alt={each.name} className="emoji" />
                <p className="name">{each.name}</p>
              </button>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  renderThankYou = () => {
    const {resources} = this.props
    const {loveEmojiUrl} = resources

    return (
      <div className="card-container">
        <img src={loveEmojiUrl} className="love-emoji" alt="love emoji" />
        <h1 className="main-heading">Thank You!</h1>
        <p className="thank-text">
          We will use your feedback to improve our customer support performance
        </p>
      </div>
    )
  }

  render() {
    const {isSubmitted} = this.state
    return (
      <div className="bg-container">
        {isSubmitted ? this.renderThankYou() : this.renderEmojis()}
      </div>
    )
  }
}

export default Feedback
