import navimg from "../../../assets/logo.png"
import dollarimg from "../../../assets/dollar-1.png"

const Navbar = ({AvailableBlance}) => {
    return (
        
            <div>
              <div className="navbar max-w-[1200px] mx-auto">
  <div className="flex-1">
    <a className="btn">
      <img className='h-[60px] w-[60px]' src={navimg} alt="" />
    </a>
  </div>
  <div className="flex gap-1">
    <span className='mt-1'>{AvailableBlance}</span>
    <span className='mt-1'><img src={dollarimg} alt="" /></span>
  </div>
  </div>
        </div>
    
    );
};

export default Navbar;