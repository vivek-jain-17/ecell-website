import Star from "./Star";

export default function About() {
  return (
    <section id="about" className="py-12 flex w-full flex-col items-center px-6">
      <p className="font-poppins text-xl md:text-2xl font-bold mb-5">About us</p>
      <p className="flex flex-col md:flex-row gap-2 font-nunito text-4xl md:text-5xl font-bold items-center text-center md:text-left">
        <Star width={50}/>
        It’s not about ideas. It’s about making ideas happen.
        <Star width={50}  rotate={110} />
      </p>
      <div className="flex flex-col md:flex-row w-full px-6 md:px-28 gap-6 md:gap-10 mt-4">
        <p className="w-full text-justify mt-6 md:mt-10 font-poppins text-lg md:text-xl">
          The Entrepreneurial Committee of RGIT College is a shining example of innovation, leadership, and opportunity, supporting a lively community for aspiring entrepreneurs and professionals. 
          With a strong record of putting together excellent events, this committee has become very important in shaping the future for its students. 
          Among these events are SAKSHAM'23, an exceptional event where developing entrepreneurs could share their new ideas and talk with industry leaders to gain valuable understanding. 
          Following this was the CAREER CATALYST where the students were given all the resources needed to confidently and skillfully enter the competitive job market. 
          The committee organizes its main event, IDEATHON'24, this event promises to be transformative, bringing creative thinkers together to develop ideas and innovate. 
          It has also collaborated with respected sponsors like ATLAS SkillTech University, Coding Ninjas, and CNBC-TV18 to create strong partnerships that improve and encourage an entrepreneurial mindset. 
          Through these activities, the Entrepreneurial Committee at RGIT is not just organizing events; it is planting the seeds for future leaders, visionaries, and those who create change.
        </p>
      </div>
    </section>
  );
}
