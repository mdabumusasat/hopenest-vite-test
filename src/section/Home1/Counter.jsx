import { useEffect, useState } from "react";

// Import icons
import icon1 from "../../assets/images/icons/counter-icon-1-1.png";
import icon2 from "../../assets/images/icons/counter-icon-1-2.png";
import icon3 from "../../assets/images/icons/counter-icon-1-3.png";
import icon4 from "../../assets/images/icons/counter-icon-1-4.png";

const counters = [
  {
    id: 1,
    icon: icon1,
    target: 50,
    suffix: "+",
    title: "Communities Supported",
  },
  {
    id: 2,
    icon: icon2,
    target: 4000,
    suffix: "+",
    title: "Meals Served",
  },
  {
    id: 3,
    icon: icon3,
    target: 3200,
    suffix: "+",
    title: "Children Educated",
  },
  {
    id: 4,
    icon: icon4,
    target: 100,
    suffix: "%",
    title: "Non-Profit & Transparent",
  },
];

const CounterItem = ({ icon, target, suffix, title }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000; // faster + smoother
    const stepTime = 16; // ~60fps
    const totalSteps = duration / stepTime;
    const increment = target / totalSteps;

    const timer = setInterval(() => {
      start += increment;

      if (start >= target) {
        start = target;
        clearInterval(timer);
      }

      setCount(Math.floor(start));
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="counter-items">
      <div className="icon">
        <img src={icon} alt={title} width={60} height={60} />
      </div>

      <div className="content">
        <h3 className="count-box">
          {count.toLocaleString()}
          {suffix}
        </h3>
        <p>{title}</p>
      </div>
    </div>
  );
};

const CounterSection = () => {
  return (
    <section className="counter-section fix">
      <div className="container">
        <div className="counter-wrapper wow fadeInUp" data-wow-delay=".3s">
          {counters.map((item) => (
            <CounterItem key={item.id} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CounterSection;