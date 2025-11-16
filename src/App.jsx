import { useState, useEffect } from 'react'
import './App.css'
import Footer from './companents/footer/footer.jsx'
import logo from '../public/logo.png'
import showcasepng from '../public/showcasepicturw.png'
import Category from './companents/categoriys/category.jsx'
import camera from "../public/camera.png"
import laptop from '../public/laptop.png'
import phone from '../public/phone.png'
import audio from '../public/audio.png'
import smartwatch from '../public/smartwatch.png'
import pscom from "../public/pccompanents.png"

function App() {
  const [data, setData] = useState([]);
  const [originalData, setOriginaldata] = useState([])
  const [card, setCard] = useState([])
  const [login, setLogin] = useState("abdulla");
  const [password, setPassword] = useState(12345);
  const [registers, setRegisters] = useState(false);
  const [checkL, setCheckL] = useState("");
  const [checkP, setCheckP] = useState("");
  const [error, setError] = useState(false);
  const [profile, setprofile] = useState(false)
  const [karzinka , setKarzinka] = useState(false)
  useEffect(() => {
    fetch("https://68c65fd9442c663bd026db89.mockapi.io/examin9")
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setOriginaldata(data);
      })      
      .catch((err) => console.log(err, err.message));
  }, []);

  const register = (e) => {
    e.preventDefault();
    if (checkL === login && Number(checkP) === password) {
      setRegisters(true);  
      setError(false);
    } else {
      setError(true);
    }
  };
  const profil = () => {
    setprofile(!profile)
  }
  const logout = () => {
    setRegisters(false)
  }
  if (!registers) {
    return (
      <form onSubmit={register} className="register">
        <h2>Login</h2>
        <input
          onChange={(e) => setCheckL(e.target.value)}
          placeholder="Write your login"
          type="text"
        />
        <input
          onChange={(e) => setCheckP(e.target.value)}
          placeholder="Write your password"
          type="password"
        />
        <p className="eroro" style={{ display: error ? "block" : "none" }}>
          ❌ Login or password error
        </p>
        <button>Send</button>
      </form>
    );
  }
  const pcComFilter = () => {
    const pcFilter = originalData.filter((item) => item.category === "PC Components")
    setData(pcFilter)
  }
  const cameraFilter = () => {
    const cameraFilter = originalData.filter((item) => item.category === "Cameras")
    setData(cameraFilter)
  }
  const laptopFilter = () => {
    const laptopfilter = originalData.filter((item) => item.category === "Laptops")
    setData(laptopfilter)
  }
  const phoneFilter = () => {
    const phonefilter = originalData.filter((item) => item.category === "Phones")
    setData(phonefilter)
  }
  const audioFilter = () => {
    const audiofilter = originalData.filter((item) => item.category === "Audio")
    setData(audiofilter)
  }
  const smartwatchFilter = () => {
    const smartfilter = originalData.filter((item) => item.category === "Smartwatches")
    setData(smartfilter)
  }  
  const backet = () => {
     setKarzinka(!karzinka)
  }
  console.log(card)
  return (
    <>
      <header>
        <div className="container">
          <nav>
            <img src={logo} alt="" />
            <ul className="nav__middle">
              <li>Home</li>
              <li>Products</li>
              <li>Blog</li>
              <li>FAQ</li>
              <li>Contact us</li>
            </ul>
            <div className="nav__end">
              <i className="fa-solid fa-magnifying-glass"></i>
              <i  onClick={backet} className="fa-solid fa-basket-shopping"></i>
              {card.length > 0 &&(
                <span className='cart-count'>{card.length}</span>
              )}
             {karzinka && (
  <div className="modal">
    <div className="modal-content">
      {card.length === 0 ? (
        <p>You havent added anything yet.</p>
      ) : (
        <>
          <div style={{ marginBottom: '15px' }}>
            <strong>Total Price: ${card.reduce((sum, item) => sum + item.price, 0)}</strong>
            <br />
            <strong>Total Items: {card.length}</strong>
          </div>
          <div>
            {card.map((item, index) => (
              <div key={index} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span>{item.name} - ${item.price}</span>
                <i
                  className="fa-solid fa-trash"
                  style={{ cursor: 'pointer', color: 'red' }}
                  onClick={() => setCard(prev => prev.filter((_, i) => i !== index))}
                ></i>
              </div>
            ))}
          </div>
          <button onClick={() => {setCard([]);alert('You have successfully purchased your items!');setKarzinka(false);}} style={{ marginTop: '15px' }}>Checkout</button>
        </>
      )}
      <button  onClick={() => setKarzinka(false)} style={{ marginTop: '10px', marginLeft: '10px' }}>Close</button>
    </div>
  </div>
              )}

              <i onClick={profil} className="fa-regular fa-user"></i>
               {profile && (
                 <div className="profile-popup">
                     <i className="fa-solid fa-circle-user profile-icon"></i>
                    <div className="profile-info">
                      <p><strong>Login:</strong> {login}</p>
                      <p><strong>Password:</strong> {password}</p>
                     </div>
                    <button onClick={logout} className="logout-btn">Log out</button>
                 </div>
               )}
            </div>
          </nav>
        </div>
      </header>
      <main>
        <div className="container">
          <section className="stn">
            <div>
              <h1>Tech Heim</h1>
              <p>
                "Join the <span>digital revolution</span>"
              </p>
              <button>Explore More</button>
            </div>
            <img src={showcasepng} alt="" />
          </section>
          <section className="stn2">
            <Category onClick = {pcComFilter} img={pscom} text={"PC Components"} />
            <Category onClick ={cameraFilter} img={camera} text={"Camera"} />
            <Category onClick={laptopFilter} img={laptop} text={"Laptop"} />
            <Category onClick ={phoneFilter} img={phone} text={"Phone"} />
            <Category onClick={audioFilter} img={audio} text={"Audio"} />
            <Category onClick={smartwatchFilter} img={smartwatch} text={"Smart Watch"} />
          </section>
          <section className="stn3">
            {data.map((item) => (
              <div className="card" key={item.id}>
                <img src={item.image} alt="" />
                <h4>{item.name}</h4>
                <p>Category: {item.category}</p>
                <p>Brand: {item.brand}</p>
                <div className="priceStock">
                  <p>${item.price}</p>
                  <p>Stock: {item.stock}</p>
                </div>
                <button onClick={()=> setCard(prev => [...prev, item])}>Add to cart</button>
              </div>
            ))}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}


export default App