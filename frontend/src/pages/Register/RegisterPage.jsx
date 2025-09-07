import RegisterForm from "../../components/Form/RegisterForm";
import { handleRegister } from "../../api/firebase";
import { useNavigate, useActionData, useNavigation } from "react-router-dom";
import AnimateProvider from "../../components/AnimateProvider/AnimateProvider";
import { useEffect } from "react";
import { register } from '../../Services/Identity';


function RegisterPage() {
  const data = useActionData();
  const navigate = useNavigate();
  const navigation = useNavigation();

  useEffect(() => {
    if (data?.type === "SUCCESS") {
      navigate("/login", {
        replace: true,
      });
    }
  }, [data]);

  return (
    <AnimateProvider>
      {data?.type === "ERROR" && (
        <p className="text-rose-700 text-xs font-bold mb-3">
          {" "}
          Error : {data.msg.split("(")[1].replace(")", "")}
        </p>
      )}

      <RegisterForm isSubmitting={navigation.state === "submitting"} />
    </AnimateProvider>
  );
}

export async function action({ request }) {
  const formData = await request.formData();
  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const password = formData.get("password").trim();
  const confirmPwd = formData.get("confirmPw").trim();

  if (password !== confirmPwd)
    return {
      type: "ERROR",
      msg: "Error (Password and confirm password must match).",
    };

  try {
    let obj = {
      full_name : name,
      email : email,
      password : password,
      password_confirmation : confirmPwd
    }
    //await register(email, password);
    await register(obj);
    return { type: "SUCCESS" };
  } catch (error) {
    console.log(error);
    return { type: "ERROR", msg: error.message };
  }
}

export default RegisterPage;
