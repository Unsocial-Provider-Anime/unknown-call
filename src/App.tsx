import StoryPlayer from "./components/StoryPlayer";
import { wrappedData } from "./data/wrappedData";

export default function App() {
  return <StoryPlayer data={wrappedData} />;
}
