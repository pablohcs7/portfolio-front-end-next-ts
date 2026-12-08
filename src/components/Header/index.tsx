"use client";

import Image from "next/image";
import { MenuHeader } from "../MenuHeader";
import { MenuHeaderItem } from "../MenuHeaderItem";

export const Header = () => (
  <>
    <div className="content-wrap header-inner">
      <a className="brand" href="#home" aria-label="Pablo, voltar ao início">
        <Image src="/logo/logo_white.svg" width={32} height={32} alt="" />
        <span>Pablo<span className="brand-dot">.</span></span>
      </a>
      <nav className="desktop-nav" aria-label="Navegação principal">
        <MenuHeaderItem optionLink="#home" optionName="Início" />
        <MenuHeaderItem optionLink="#projects" optionName="Projetos" />
        <MenuHeaderItem optionLink="#about" optionName="Sobre" />
        <MenuHeaderItem optionLink="#contacts" optionName="Contato" />
      </nav>
      <MenuHeader />
    </div>
    <noscript>
      <style>{".menu-toggle{display:none!important}"}</style>
      <nav className="no-js-nav" aria-label="Navegação sem JavaScript">
        <a href="#home">Início</a><a href="#projects">Projetos</a><a href="#about">Sobre</a><a href="#contacts">Contato</a>
      </nav>
    </noscript>
  </>
);
