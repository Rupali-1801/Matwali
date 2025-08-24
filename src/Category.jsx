import { FaBorderAll, FaPizzaSlice } from "react-icons/fa";
import { MdFreeBreakfast, MdOutlineFoodBank } from "react-icons/md";
import { TbSoupFilled } from "react-icons/tb";
import { CiBowlNoodles } from "react-icons/ci";
import { GiHamburger } from "react-icons/gi";

const categories = [
  {
    id: 1,
    name: "All",
    image: <FaBorderAll className="w-[50px] h-[50px] text-green-600" />,
  },
  {
    id: 2,
    name: "breakfast",
    image: <MdFreeBreakfast className="w-[50px] h-[50px] text-green-600" />,
  },
  {
    id: 3,
    name: "soup",
    image: <TbSoupFilled className="w-[50px] h-[50px] text-green-600" />,
  },
  {
    id: 4,
    name: "noodles",
    image: <CiBowlNoodles className="w-[50px] h-[50px] text-green-600" />,
  },
  {
    id: 5,
    name: "burger",
    image: <GiHamburger className="w-[50px] h-[50px] text-green-600" />,
  },
  {
    id: 6,
    name: "pizza",
    image: <FaPizzaSlice className="w-[50px] h-[50px] text-green-600" />,
  },
  {
    id: 7,
    name: "chay",
    image: <MdOutlineFoodBank className="w-[50px] h-[50px] text-green-600" />,
  },
];

export default categories;
