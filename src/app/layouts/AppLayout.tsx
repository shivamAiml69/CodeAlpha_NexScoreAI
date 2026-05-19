import { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Topbar } from '../components/Topbar';
import { Dashboard } from '../pages/Dashboard';
import { LoanEligibility } from '../pages/LoanEligibility';
import { CreditRiskAnalysis } from '../pages/CreditRiskAnalysis';

interface AppLayoutProps {
  initialPage?: string;
}

export const AppLayout = ({ initialPage = 'dashboard' }: AppLayoutProps) => {
  const [activePage, setActivePage] = useState(initialPage);

  const pageConfig = {
    dashboard: {
      title: 'Dashboard',
      component: Dashboard,
    },
    loan: {
      title: 'Loan Eligibility',
      component: LoanEligibility,
    },
    'risk-analysis': {
      title: 'Credit Risk Analysis',
      component: CreditRiskAnalysis,
    },
  };

  const currentPage = pageConfig[activePage as keyof typeof pageConfig];
  const PageComponent = currentPage.component;

  return (
    <div className="flex h-screen bg-[#060408] overflow-hidden">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar title={currentPage.title} />

        <div className="flex-1 overflow-y-auto">
          <PageComponent />
        </div>
      </div>
    </div>
  );
};
