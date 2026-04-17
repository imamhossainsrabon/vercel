import React, { use } from 'react';
export const metadata = {
  title: "App Details Page | My Conceptual Session Project",
  description: "This project is for only practice purpose",
};
const AppDetailsPage = ({params}) => {
    const {id} = use(params)
    console.log(id)
    return (
        <div>
            This App Details Page
        </div>
    );
};

export default AppDetailsPage;