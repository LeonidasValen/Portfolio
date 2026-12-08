import proyects from '../../api/proyect.json'
import { useLanguage } from '../../context/languageContext'
import { useState } from 'react'
import './proyect.css'
import { useEffect } from 'react';

const title = {
    Español: "Proyectos",
    English: "Proyect"
};

export function Proyects() {

    const { language } = useLanguage()

    const itemsPerPage = 4;

    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.ceil(proyects.length / itemsPerPage);

    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentItems = proyects.slice(startIndex, startIndex + itemsPerPage);

    useEffect(() => {
        setCurrentPage((prev) => Math.min(prev, Math.max(totalPages, 1)));
    }, [totalPages]);

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    const getVisiblePages = () => {

        if (totalPages <= 5) {
            return Array.from({ length: totalPages }, (_, i) => i + 1);
        }

        if (currentPage <= 3) {
            return [1, 2, 3, 4, "...", totalPages];
        }

        if (currentPage >= totalPages - 2) {
            return [
                1,
                "...",
                totalPages - 3,
                totalPages - 2,
                totalPages - 1,
                totalPages
            ];
        }

        return [
            1,
            "...",
            currentPage - 1,
            currentPage,
            currentPage + 1,
            "...",
            totalPages
        ];
    };

    const linkIcon = (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="icon icon-tabler icons-tabler-outline icon-tabler-link"
        >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M9 15l6 -6" />
            <path d="M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464" />
            <path d="M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463" />
        </svg>
    );

    const btnNext = (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-chevron-right"><path stroke="none" d="M0 0h24v24H0z" fill="none"></path><path d="M9 6l6 6l-6 6"></path></svg>
    );
    const btnPrev = (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-chevron-left"><path stroke="none" d="M0 0h24v24H0z" fill="none"></path><path d="M15 6l-6 6l6 6"></path></svg>
    );

    return (
        <section className='proyects' id='proyects'>
            <h1 className='title-section'>{title[language]}</h1>

            {totalPages > 1 && (
                <div className="pagination-proyects">

                    <div className="pag-btn-container">
                        <button
                            className="btn-prev"
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            aria-label="Página anterior"
                        >
                            {btnPrev}
                        </button>
                    </div>

                    {getVisiblePages().map((page, index) => (
                        page === "..." ? (
                            <span key={`dots-${index}`} className="pagination-dots">
                                ...
                            </span>
                        ) : (

                            <div className="pag-btn-container" key={page}>
                                <button

                                    className={`btn-page ${currentPage === page ? "active" : ""}`}
                                    onClick={() => handlePageChange(page)}
                                    aria-current={currentPage === page ? "page" : undefined}
                                    disabled={currentPage === page}
                                >
                                    {page}
                                </button>
                            </div>
                        )
                    ))}

                    <div className="pag-btn-container">
                        <button
                            className="btn-next"
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            aria-label="Página siguiente"
                        >
                            {btnNext}
                        </button>
                    </div>

                </div>
            )}

            <div className='proyects-content'>

                {currentItems.map((proyect) => (

                    <article className='proyect-article' key={proyect.id}>
                        <div >
                            {/* <a className='img-proyect' href={proyect.href} target='_blank'>
                                <img src={proyect.thumbnail} alt="foto-proyecto" />
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-link">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                    <path d="M9 15l6 -6" /><path d="M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464" />
                                    <path d="M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463" />
                                </svg>
                            </a> */}

                            <div>
                                {proyect.href ? (
                                    <a
                                        className="img-proyect"
                                        href={proyect.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <img src={proyect.thumbnail} alt="foto-proyecto" />
                                        {linkIcon}
                                    </a>
                                ) : (
                                    <div className="img-proyect">
                                        <img src={proyect.thumbnail} alt="foto-proyecto" />
                                    </div>
                                )}
                            </div>


                            <div className='info-proyect'>
                                <div className='proyect-title'>
                                    <span>{proyect.title}</span>
                                    <p className={`${proyect.colorEstado}`}>• {proyect.estado}</p>
                                </div>
                                <p className='proyect-desc'>{proyect.desc[language]}</p>
                            </div>

                            <div className='skills-proyects'>
                                {proyect.skills.map((skill, index) => (
                                    <div key={index} className='skill'>{skill}</div>
                                ))}
                            </div>

                            {
                                proyect.repositorio && (
                                    <a className='linkRepository' href={proyect.repositorio} target='_index'>Ver Reposiorio →</a>
                                )
                            }

                        </div>
                    </article>
                ))


                }

            </div >





        </section >
    )
}