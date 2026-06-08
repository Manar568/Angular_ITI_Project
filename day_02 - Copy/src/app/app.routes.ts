import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Product } from './Products/product/product';
import { Profile } from './profile/profile';
import { NotFound } from './not-found/not-found';
import { ProductDetails } from './Shared/product-details/product-details';
import { Register } from './Auth/register/register';
import { Login } from './Auth/login/login';
import { Clock } from './clock/clock';
import { ApiProduct } from './core/api-product/api-product';
import { LoginWithApi } from './Auth/login-with-api/login-with-api';
import { authGuardGuard } from './Auth/auth-guard-guard';

export const routes: Routes = [


{
    path:'',
    redirectTo:'products',
    pathMatch:'full',
},
{
    path:'home',
    component:Home,

},
{
    path:'products/:id',
    component:ProductDetails,

},
{
    path:'about',
    component:About,
}
,
{
    path:'contact',
    component:Contact,
}
,
{
    path:'products',
    component:Product,
}
,
{
    path:'profile',
    component:Profile,
},
{
    path:'register',
    component:Register,
            canActivate: [authGuardGuard],

}
,
{
    path:'login',
    component:Login,

}
,
{
    path:'apiLogin',
    component:LoginWithApi,
    canActivate: [authGuardGuard],
    

    

}
,
{
    path:'clock',
    component:Clock,
}
,

{ path: 'api-products',
     component: ApiProduct,
     },

{
    path:'**',
    component:NotFound,
}












];
