"use client";

import { Modal, ModalBody, ModalContent, ModalOverlay, useDisclosure, usePrefersReducedMotion } from "@chakra-ui/react";
import { useRef, useState } from "react";
import { MenuHeaderItem } from "../MenuHeaderItem";

const destinations = [
  { id: "home", label: "Início" },
  { id: "projects", label: "Projetos" },
  { id: "about", label: "Sobre" },
  { id: "contacts", label: "Contato" },
];

export const MenuHeader = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const prefersReducedMotion = usePrefersReducedMotion();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pendingDestination = useRef<string | null>(null);
  const [returnFocusOnClose, setReturnFocusOnClose] = useState(true);

  const closeMenu = () => {
    pendingDestination.current = null;
    setReturnFocusOnClose(true);
    onClose();
  };

  const navigate = (id: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    pendingDestination.current = id;
    setReturnFocusOnClose(false);
    onClose();
  };

  const afterClose = () => {
    const id = pendingDestination.current;
    if (!id) return;
    pendingDestination.current = null;
    const section = document.getElementById(id);
    const heading = section?.querySelector<HTMLElement>("h1, h2");
    window.history.pushState(null, "", `#${id}`);
    section?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    heading?.setAttribute("tabindex", "-1");
    requestAnimationFrame(() => requestAnimationFrame(() => heading?.focus({ preventScroll: true })));
  };

  return (
    <>
      <button ref={triggerRef} className="menu-toggle" type="button" aria-label="Abrir menu" aria-expanded={isOpen} aria-controls="mobile-navigation" onClick={() => { setReturnFocusOnClose(true); onOpen(); }}>
        <span /><span />
      </button>
      <Modal isOpen={isOpen} onClose={closeMenu} onCloseComplete={afterClose} size="full" motionPreset={prefersReducedMotion ? "none" : "scale"} returnFocusOnClose={returnFocusOnClose} finalFocusRef={triggerRef}>
        <ModalOverlay className="mobile-menu-overlay" />
        <ModalContent className="mobile-menu-panel" backgroundColor="#11141b" borderRadius="0" margin="0" aria-label="Navegação do portfólio">
          <div className="mobile-menu-head">
            <span>Pablo<span className="brand-dot">.</span></span>
            <button className="menu-close" type="button" onClick={closeMenu} aria-label="Fechar menu">×</button>
          </div>
          <ModalBody className="mobile-menu-body">
            <nav id="mobile-navigation" aria-label="Navegação móvel">
              {destinations.map(({ id, label }) => (
                <MenuHeaderItem key={id} optionLink={`#${id}`} optionName={label} onNavigate={navigate(id)} />
              ))}
            </nav>
            <p>Web, mobile e backend para o que precisa funcionar no dia a dia.</p>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};
