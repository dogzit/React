import Test from "../_components/TestComponent";

const Page = () => {
  return (
    <div className="flex">
      <span>Hi,</span>
      <span>
        <Test name="Galu" />
      </span>
    </div>
  );
};
export default Page;
