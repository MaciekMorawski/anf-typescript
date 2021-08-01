import React from 'react';
import { Route } from 'react-router-dom';

import { AppFooter } from 'ui/app/AppFooter';
import { AppHeader } from 'ui/app/AppHeader';
import { AppMain } from 'ui/app/AppMain';

import { AccountHistory } from 'ui/transfers/AccountHistory';
import { EmployeePlans } from 'ui/employee-plans/EmployeePlans';
import { ExamPage } from 'ui/tasks/ExamPage';
import { Welcome } from 'ui/app/Welcome';


export const Main: React.FC = () => {
  return (
    <div className="App">
      <AppHeader/>
      <AppMain>
        <Route exact path="/" component={Welcome} />
        <Route exact path="/employee-plans" component={EmployeePlans} />
        <Route exact path="/account-history" component={AccountHistory} />
        <Route exact path="/exam" component={ExamPage} />
        <Route exact path="/authorize-device" component={() => <>Treść pojawi się w module Maszyny stanowe</>} />
        <Route exact path="/change-limits" component={() => <>Treść pojawi się w module Maszyny stanowe</>} />
        <Route exact path="/currency-exchange" component={() => <>Treść pojawi się w module Programowanie Reaktywne</>} />
      </AppMain>
      <AppFooter/>
    </div>
  )
}
