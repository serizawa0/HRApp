import { Routes } from '@angular/router';
import { InternalRuleComponent } from './pages/principal/internal-rule-component/internal-rule-component';
import { AboutGBLComponent } from './pages/principal/about-gblcomponent/about-gblcomponent';
import { StaffComponent } from './pages/principal/staff-component/staff-component';
import { CalendarComponent } from './pages/principal/calendar/calendar-component/calendar-component';
import { PrincipalComponent } from './pages/principal/principal-component/principal-component';
import { LoginComponent } from './pages/login/login-component/login-component';

export const routes: Routes = [
    {
        path:'', component:LoginComponent
    },
    {
        path:'app', component:PrincipalComponent, children:[
            {
                path:'', component:CalendarComponent
            },
            {
                path:'staff', component:StaffComponent
            },
            {
                path:'about', component:AboutGBLComponent
            },
            {
                path:'rule', component:InternalRuleComponent
            }
        ]
    }
];
