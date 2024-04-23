


export default function TabsOffer(props) {
    

    return (
        <>
        <ul className="faqs__tabs">
        {questions.map((section, index) => (
          <li
            key={section.id}
            className={activeTabIndex === index ? "faq-li active" : "faq-li"}
            onClick={() => handleTabClick(index)}
          >
            <Image
              src={section.iconCategory}
              width={100}
              height={60}
              alt="icon"
            />
            <br />
            <p>{section.name}</p>
          </li>
        ))}
      </ul>
        </>
    )
}
