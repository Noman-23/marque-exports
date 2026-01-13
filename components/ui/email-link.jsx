'use client';

export const EmailLink = ({ value = 'info@marqueexports.com' }) => {
  const handleClick = (e) => {
    e.preventDefault();

    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isMobile) {
      window.location.href = `mailto:${value}`;
    } else {
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${value}`;
      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <a href={`mailto:${value}`} onClick={handleClick} className='animated-link'>
      {value}
    </a>
  );
};
