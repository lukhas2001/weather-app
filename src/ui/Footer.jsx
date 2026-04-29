import { Button } from "@mui/material";
import { linksArray } from "../helpers/LinksArray";

const Footer = () => {
  return (
    <footer className="mt-4 mb-4 text-black-50">
      <h5 className="d-flex justify-content-center mb-4">
        Siguenos en nuestras redes sociales a traves de los siguientes links:
      </h5>

      <div className="container d-flex justify-content-center">
        {linksArray.map((link, i) => (
          <a key={i} target="_blank" href={link.linkName}>
            <Button
              className="mx-2 rounded"
              color="secondary"
              variant="outlined"
            >
              {link.icon}
            </Button>
          </a>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
