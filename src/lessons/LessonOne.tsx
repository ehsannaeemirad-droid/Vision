import { Collocations } from "../sections/Collocations";
import { Conversation } from "../sections/Conversation";
import { GetReady } from "../sections/GetReady";
import { ListeningSpeaking } from "../sections/ListeningSpeaking";
import { NewWords } from "../sections/NewWords";
import { Opener } from "../sections/Opener";
import { PassiveVoice } from "../sections/PassiveVoice";
import { Reading } from "../sections/Reading";
import { TagQuestions } from "../sections/TagQuestions";
import { WhatYouLearned } from "../sections/WhatYouLearned";
import { Writing } from "../sections/Writing";

export function LessonOne() {
  return (
    <>
      <Opener />
      <GetReady />
      <Conversation />
      <NewWords />
      <Reading />
      <Collocations />
      <PassiveVoice />
      <TagQuestions />
      <ListeningSpeaking />
      <Writing />
      <WhatYouLearned />
    </>
  );
}
