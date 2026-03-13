import { Navigate, Outlet, useLocation } from 'react-router-dom';

const PrivateLayout = () => {
 
  const isAuthenticated = localStorage.getItem('token'); 
  // const isAuthenticated = true
  const location = useLocation();

  return isAuthenticated ? (
    <div className="admin-layout">
      <header style={{width:"100%" , textAlign:"center", backgroundColor:"black", color:"white", padding:"15px"}}>Codeverse Admin Header</header>
      <Outlet /> 
    
    </div>
  ) : (
   
    <Navigate to="/" state={{ from: location }} replace />
  );
};

export default PrivateLayout;
