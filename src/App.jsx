import { useState } from 'react'
import ProfileCard from './components/ProfileCard'
import Title from './components/Title'
import SkillCard from './components/SkillCard'
import TechCard from './components/TechCard'
import Button from './components/Button'

function App() {
  const [show, setShow] = useState(true)

  return (
    <div className="page">
      <ProfileCard
        name="Аюткулов А.А"
        about="школьних учу React"
      />

      <Title text="Что я умею -" />
      <div className="cards">
        <SkillCard name="HTML" text="Могу сверстать страницу" />
        <SkillCard name="С#" text="ООП" />
        <SkillCard name="JavaScript" text="Функции и не только "/>
        <SkillCard name="Git" text="Управлять командной строкой" />
      </div>

      <Title text="что хочу изучить" />
      <Button
        text={show ? 'скрыть' : 'Показать'}
        onClick={() => setShow(!show)}
      />
      {show ? (
        <div className="cards">
          <TechCard name="TypeScript" />
          <TechCard name="PHP" />
          <TechCard name="C" />
          <TechCard name="Lua" />
          <TechCard name="kotlin" />
          <TechCard name="GO" />
          <TechCard name="C++" />
          <TechCard name="Ruby" />
          <TechCard name="Python" />
          <TechCard name="Rust" />
        </div>
      ) : (
        <p>список скрыт</p>
      )}
    </div>
  )
}
export default App
