import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import TeamPage from '@/app/team/page';

describe('Team Page', () => {
  it('renders the page title from the brief', () => {
    render(<TeamPage />);
    expect(
      screen.getByRole('heading', { level: 1, name: 'The THRIVE Lab Team' }),
    ).toBeInTheDocument();
  });

  it('renders the hero kicker and subtitle', () => {
    render(<TeamPage />);
    expect(screen.getByText('Our People')).toBeInTheDocument();
    expect(screen.getByText(/collective expertise spans/)).toBeInTheDocument();
    expect(
      screen.getByText(/Scientific collaboration and mentorship are central/),
    ).toBeInTheDocument();
  });

  it('renders the lab director section', () => {
    render(<TeamPage />);
    expect(screen.getByRole('heading', { name: 'Lab Director' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Gloria Aidoo-Frimpong, PhD, MPH, MA' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Founder & Director, The THRIVE Lab @ VCU'),
    ).toBeInTheDocument();
    expect(
      screen.getAllByAltText('Photo of Dr. Gloria Aidoo-Frimpong').length,
    ).toBeGreaterThan(0);
    expect(
      screen.getByRole('link', { name: 'Learn More About Dr. Aidoo-Frimpong →' }),
    ).toHaveAttribute('href', '/about');
  });

  it('renders the section heading', () => {
    render(<TeamPage />);
    expect(screen.getByText('Meet the Lab')).toBeInTheDocument();
  });

  it('renders role group headings', () => {
    render(<TeamPage />);
    expect(screen.getByRole('heading', { name: 'Principal Investigator' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Graduate Students' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Lab Members' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Affiliates & Collaborators' }),
    ).toBeInTheDocument();
  });

  it('renders the PI', () => {
    render(<TeamPage />);
    expect(screen.getAllByText('Dr. Gloria Aidoo-Frimpong').length).toBeGreaterThan(0);
  });

  it('renders lab members awaiting documents', () => {
    render(<TeamPage />);
    expect(screen.getByText('Winfred Kofi Mensah')).toBeInTheDocument();
    expect(screen.getByText('Yaa Adutwumwaa Obeng')).toBeInTheDocument();
    expect(screen.getByText('Abass Tando Abubakar')).toBeInTheDocument();
    expect(screen.getByText('Senam Aku Biddah')).toBeInTheDocument();
  });

  it('keeps removed members off the roster', () => {
    render(<TeamPage />);
    expect(screen.queryByText('Nihith Nath')).not.toBeInTheDocument();
    expect(screen.queryByText('Dr. David')).not.toBeInTheDocument();
    expect(screen.queryByText('Enock Azasu')).not.toBeInTheDocument();
  });

  it('lists Daniel Selase Anyidoho and Angela among past members', () => {
    render(<TeamPage />);
    expect(
      screen.getByRole('heading', { name: 'Past Members' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Daniel Selase Anyidoho')).toBeInTheDocument();
    expect(screen.getByText('Angela Ama Kpeli Sam')).toBeInTheDocument();
    expect(screen.getByText('Emmanuel Ekpor')).toBeInTheDocument();
    expect(screen.getByText('Benjamin Baah Konadu')).toBeInTheDocument();
    expect(
      screen.queryByLabelText('Profile: Daniel Selase Anyidoho'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByLabelText('Profile: Angela Ama Kpeli Sam'),
    ).not.toBeInTheDocument();
  });

  it('shows Brian Ankrah with a photo and keeps his email private', () => {
    render(<TeamPage />);
    expect(screen.getByText('Brian Ankrah')).toBeInTheDocument();
    expect(screen.getByAltText('Photo of Brian Ankrah')).toBeInTheDocument();
    expect(
      screen.queryByText('Brianankrah@yahoo.com'),
    ).not.toBeInTheDocument();
  });

  it('replaces Ebenezer Asare with Ensign Global University, Ghana', () => {
    render(<TeamPage />);
    expect(screen.queryByText('Ebenezer Asare')).not.toBeInTheDocument();
    expect(
      screen.getByText('Ensign Global University, Ghana'),
    ).toBeInTheDocument();
    const logoLink = screen.getByRole('link', {
      name: 'Ensign Global University, Ghana (opens in new tab)',
    });
    expect(logoLink).toHaveAttribute('href', 'https://ensign.edu.gh/');
    expect(logoLink).toHaveAttribute('target', '_blank');
    expect(
      screen.getByAltText('Ensign Global University, Ghana logo'),
    ).toBeInTheDocument();
  });

  it('renders the graduate students', () => {
    render(<TeamPage />);
    expect(
      screen.getByText('Osman Abdul-Fatawu Iddrisu'),
    ).toBeInTheDocument();
  });

  it('renders ORCID and LinkedIn profile links for members who have them', () => {
    render(<TeamPage />);
    const orcidLinks = screen.getAllByRole('link', { name: /ORCID profile/ });
    expect(orcidLinks.length).toBeGreaterThan(0);
    const linkedInLinks = screen.getAllByRole('link', { name: /LinkedIn profile/ });
    expect(linkedInLinks.length).toBeGreaterThan(0);
    for (const link of [...orcidLinks, ...linkedInLinks]) {
      expect(link).toHaveAttribute('target', '_blank');
    }
  });

  it('never shows personal email addresses or mailto links', () => {
    render(<TeamPage />);
    expect(screen.queryByRole('link', { name: /Email/ })).not.toBeInTheDocument();
    const links = screen.getAllByRole('link');
    for (const link of links) {
      expect(link.getAttribute('href')).not.toMatch(/^mailto:/);
    }
  });

  it('directs contact inquiries to the contact form', () => {
    render(<TeamPage />);
    expect(screen.getByText(/use our contact form/)).toBeInTheDocument();
  });

  it('renders the training and mentorship section', () => {
    render(<TeamPage />);
    expect(
      screen.getByRole('heading', {
        name: 'Developing the Next Generation of Scholars',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Interested in Joining The THRIVE Lab? →' }),
    ).toHaveAttribute('href', '/contact');
  });
});
