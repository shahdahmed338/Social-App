import { IoMdHome } from "react-icons/io";
import { FaUserFriends } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { FaStore } from "react-icons/fa";
import { TbBadge } from "react-icons/tb";
import { FaFlag } from "react-icons/fa6";
import { NavLink } from "react-router-dom";



export default function SideBar() {

const menuOptions = [
    {
        label: 'Home',
        icon: <IoMdHome size={20} className="text-blue-500" />,
        bgColor: 'bg-blue-500/10',
        path: '/'
    },
      {
        label: 'Friends',
        icon: <FaUserFriends  size={20} className="text-green-500" />,
        bgColor: 'bg-green-500/10',
        path: '/friends'
    },
   {
        label: 'Groups',
        icon: <FaUsers  size={20} className="text-orange-500" />,
        bgColor: 'bg-orange-500/10',
        path: '/groups'
    },
      {     label: 'MarketPlace',
        icon: <FaStore  size={20} className="text-violet-500" />,
        bgColor: 'bg-violet-500/10',
        path: '/marketplace'
    },
       {     label: 'Saved',
        icon: <TbBadge   size={20} className="text-red-500" />,
        bgColor: 'bg-red-500/10',
        path: '/saved'
    },
       {     label: 'Pages',
        icon: <FaFlag  size={20} className="text-sky-500" />,
        bgColor: 'bg-sky-500/10',
        path: '/pages'
    },
       {     label: 'Faviorites',
        icon: <IoMdHome  size={20} className="text-black-500" />,
        bgColor: 'bg-black-500/10',
        path: '/faviorites'
    },
]

const myGroups=[
    {groupIcon:"https://tse3.mm.bing.net/th/id/OIP.VD84JPuRoBcibq6zuovXBAHaGn?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        groupName:"Music Lovers",
    },
     {groupIcon:"https://tse1.mm.bing.net/th/id/OIP.tpStO-cD_Nvh3nC5sTM6uAHaEJ?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        groupName:"Tec Innovators",
    },
     {groupIcon:"https://tse4.mm.bing.net/th/id/OIP.LhCL8O1Hryn22TfEgkwOnwHaE7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        groupName:"Book Club",
    },
     {groupIcon:"https://img.freepik.com/premium-photo/travelers-exploring-beautiful-landscapes-world-tourism-day-taking-photos-enjoying_172447-9272.jpg?w=1480",
        groupName:"Travel Explorers",
    }

]
  return (
    <>
<div className=" p-4 rounded-lg  ">
<div className="flex flex-col gap-1">
 {menuOptions.map((option, index) => (
  <NavLink key={option.label} to={option.path} className={({ isActive }) => `flex items-center gap-2 p-2 rounded-lg ${isActive ? option.bgColor : 'hover:bg-gray-200'}`}>
<div className="`${option.bgColor} p-2 rounded-full `">
    {option.icon}
</div>
<span className="font-medium text-sm">{option.label}</span>
  </NavLink>
))}
</div>
<div className="mt-4 spce-y-4">
<h2 className="border-t border-gray-200 pt-4 font-semibold text-xl ">My Groups</h2>
{myGroups.map((group) => (
  <div key={group.groupName} className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-200">
    <img src={group.groupIcon} alt={group.groupName} className="w-8 h-8 rounded-full" />
    <span className="font-medium text-sm">{group.groupName}</span>
  </div>
))}
</div>

</div>
    </>
  )
}
