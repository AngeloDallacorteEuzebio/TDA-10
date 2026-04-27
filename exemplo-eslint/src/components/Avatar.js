function Avatar({ srcImage, size }) {
  return (
    <img
      src={srcImage}
      width={size}
      height={size}
      alt="imagem pessoa"
      style={{ borderRadius: "50%" }}
    />
  );
}

export default Avatar;