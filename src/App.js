import './App.css'
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Travel from './components/Travel'

// Replace your code here
class App extends Component {
  state = {data: [], isLoading: true}

  componentDidMount() {
    this.getData()
  }

  getData = async () => {
    const url = ' https://apis.ccbp.in/tg/packages'
    const options = {
      method: 'GET',
    }
    const response = await fetch(url, options)

    const dataa = await response.json()
    const formatData = dataa.packages.map(e => ({
      id: e.id,
      name: e.name,
      imageUrl: e.image_url,
      description: e.description,
    }))
    this.setState({isLoading: false, data: formatData})
  }

  renderLoading = () => (
    <div data-testid="loader" className="loader-con">
      <Loader type="TailSpin" color="#00BFFF" height={50} width={50} />
    </div>
  )

  successPage = () => {
    const {data} = this.state

    return (
      <ul className="ulCon">
        {data.map(e => (
          <Travel travelDetails={e} key={e.id} />
        ))}
      </ul>
    )
  }

  render() {
    const {isLoading} = this.state
    return (
      <div className="con">
        <h1 className="heading">Travel Guide</h1>
        <div className="con1">
          {isLoading ? this.renderLoading() : this.successPage()}
        </div>
      </div>
    )
  }
}

export default App
