const isValidEmailFunc = (email: string) => {
  const re =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  const cyrilliTest = /[а-яё]/i;

  return (
    re.test(String(email).toLowerCase()) &&
    !cyrilliTest.test(String(email).toLowerCase())
  );
};

export default isValidEmailFunc;
