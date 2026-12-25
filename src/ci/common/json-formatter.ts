const jsonFormatter =
  (space: number) => 
  (object: { [key: string]: unknown }) => {
    return JSON.stringify(object, null, space);
  };

export default jsonFormatter;