import {createBrowserRouter} from 'react-router-dom';
import { RouterProvider } from 'react-router-dom';
import Dashboard from './pages/dashboard';
import Login from './pages/login';
import PrivateLayout from './pages/PrivateLayout';

function App(){

  const routes= createBrowserRouter(
    [

     {
    path: '/',
    element: <Login />,
  },
  {
  
    element: <PrivateLayout />,
    children: [
      {
        path: '/dashboard',
        element: <Dashboard />,
      },
     
      
    ],
  },
 
    ]
  )

return(
  <RouterProvider router={routes}></RouterProvider>
)
}

export default App;



