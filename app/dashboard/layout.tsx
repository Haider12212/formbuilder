import { SignedIn } from '@clerk/nextjs';
import React from 'react';
import Sidenav from './_components/Sidenav';

type Props = {
  children: React.ReactNode;
};

const LayoutDashboard = (props: Props) => {
  return (
    <SignedIn>
      <div >
        <div className="md:w-64 fixed">

        <Sidenav />
        </div>

        {/* Main Content Section */}
        <div className="md:ml-64">
          {props.children}
        </div>
      </div>
    </SignedIn>
  );
};

export default LayoutDashboard;
